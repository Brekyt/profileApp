import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Post } from './models/post.model';
import { PostImage } from './models/post-image.model';
import { PostsController } from './posts.controller';
import { PostsService } from './posts.service';

@Module({
  imports: [SequelizeModule.forFeature([Post, PostImage])],
  controllers: [PostsController],
  providers: [PostsService],
})
export class PostsModule {}
