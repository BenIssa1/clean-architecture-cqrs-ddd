import { Post } from '@posts/domain/entities/post.entity';
import { PostOrmEntity } from './post.orm-entity';

export class PostMapper {
  static toDomain(orm: PostOrmEntity): Post {
    return Post.reconstitute({
      id: orm.id,
      title: orm.title,
      slug: orm.slug,
      content: orm.content,
      tagIds: orm.tags ? orm.tags.map((t) => t.id) : [],
      authorId: orm.authorId,
      published: orm.published,
      createdAt: orm.createdAt,
      updatedAt: orm.updatedAt,
    });
  }

  static toOrm(domain: Post): PostOrmEntity {
    const orm = new PostOrmEntity();
    orm.id = domain.id;
    orm.title = domain.title;
    orm.slug = domain.slug;
    orm.content = domain.content;
    orm.authorId = domain.authorId;
    orm.published = domain.published;
    orm.createdAt = domain.createdAt;
    orm.updatedAt = domain.updatedAt;
    // tags relation is managed by the repository
    return orm;
  }
}
