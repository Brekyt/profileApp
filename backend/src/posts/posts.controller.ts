import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  Request,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PostsService } from './posts.service';

const postFilesStorage = diskStorage({
  destination: './uploads/posts',
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    cb(null, `${unique}${extname(file.originalname)}`);
  },
});

@UseGuards(JwtAuthGuard)
@Controller('posts')
export class PostsController {
  constructor(private postsService: PostsService) {}

  // POST /posts — multipart/form-data: поле "text" + до 10 файлов "images"
  @Post()
  @UseInterceptors(
    FilesInterceptor('images', 10, { storage: postFilesStorage }),
  )
  create(
    @Request() req: { user: { id: string } },
    @Body() dto: CreatePostDto,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    return this.postsService.create(req.user.id, dto, files ?? []);
  }

  // GET /posts?limit=10&offset=0&sort=desc
  @Get()
  findAll(
    @Request() req: { user: { id: string } },
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(0), ParseIntPipe) offset: number,
    @Query('sort') sort: string = 'desc',
  ) {
    const order = sort.toLowerCase() === 'asc' ? 'ASC' : 'DESC';
    return this.postsService.findAll(req.user.id, limit, offset, order);
  }

  // GET /posts/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.postsService.findOne(id);
  }

  // PUT /posts/:id
  @Put(':id')
  update(
    @Request() req: { user: { id: string } },
    @Param('id') id: string,
    @Body() dto: UpdatePostDto,
  ) {
    return this.postsService.update(id, req.user.id, dto);
  }

  // DELETE /posts/:id
  @Delete(':id')
  remove(@Request() req: { user: { id: string } }, @Param('id') id: string) {
    return this.postsService.remove(id, req.user.id);
  }
}
