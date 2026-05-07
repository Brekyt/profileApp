import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { unlinkSync } from 'fs';
import { join } from 'path';
import { Post } from './models/post.model';
import { PostImage } from './models/post-image.model';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(
    @InjectModel(Post) private postModel: typeof Post,
    @InjectModel(PostImage) private postImageModel: typeof PostImage,
  ) {}

  async create(
    userId: string,
    dto: CreatePostDto,
    files: Express.Multer.File[],
  ) {
    const post = await this.postModel.create({ text: dto.text, userId });
    if (files.length) {
      await this.postImageModel.bulkCreate(
        files.map((f) => ({
          url: `/uploads/posts/${f.filename}`,
          postId: post.id,
        })),
      );
    }
    return this.findOne(post.id);
  }

  async findAll(
    userId: string,
    limit: number,
    offset: number,
    order: 'ASC' | 'DESC',
  ) {
    const { count, rows } = await this.postModel.findAndCountAll({
      where: { userId },
      include: [PostImage],
      order: [['createdAt', order]],
      limit,
      offset,
      distinct: true,
    });
    return { total: count, posts: rows };
  }

  async findOne(id: string) {
    const post = await this.postModel.findByPk(id, { include: [PostImage] });
    if (!post) throw new NotFoundException('Пост не найден');
    return post;
  }

  async update(id: string, userId: string, dto: UpdatePostDto) {
    const post = await this.postModel.findByPk(id);
    if (!post) throw new NotFoundException('Пост не найден');
    if (post.userId !== userId) throw new ForbiddenException('Нет доступа');
    await post.update({ text: dto.text });
    return this.findOne(id);
  }

  async remove(id: string, userId: string) {
    const post = await this.postModel.findByPk(id, { include: [PostImage] });
    if (!post) throw new NotFoundException('Пост не найден');
    if (post.userId !== userId) throw new ForbiddenException('Нет доступа');
    for (const image of post.images) {
      try {
        unlinkSync(join(process.cwd(), image.url));
      } catch {
        // файл уже удалён — игнорируем
      }
    }
    await post.destroy();
  }
}
