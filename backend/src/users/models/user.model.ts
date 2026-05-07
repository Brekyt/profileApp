import { Column, DataType, HasMany, Model, Table } from 'sequelize-typescript';
import { Post } from '../../posts/models/post.model';

@Table({ tableName: 'users', timestamps: true })
export class User extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  declare id: string;

  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  declare email: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare password: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare firstName: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare lastName: string;

  @Column({ type: DataType.DATEONLY, allowNull: true })
  declare birthDate: Date | null;

  @Column({ type: DataType.TEXT, allowNull: true })
  declare about: string | null;

  @Column({ type: DataType.STRING, allowNull: true })
  declare phone: string | null;

  @Column({ type: DataType.STRING, allowNull: true })
  declare avatarUrl: string | null;

  @Column({ type: DataType.TEXT, allowNull: true })
  declare refreshToken: string | null;

  @HasMany(() => Post)
  declare posts: Post[];
}
