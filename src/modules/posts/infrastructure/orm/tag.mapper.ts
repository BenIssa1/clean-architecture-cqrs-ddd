import { Tag } from '@posts/domain/entities/tag.entity';
import { TagOrmEntity } from './tag.orm-entity';

export class TagMapper {
  static toDomain(orm: TagOrmEntity): Tag {
    return Tag.reconstitute({
      id: orm.id,
      name: orm.name,
      slug: orm.slug,
      createdAt: orm.createdAt,
    });
  }

  static toOrm(domain: Tag): TagOrmEntity {
    const orm = new TagOrmEntity();
    orm.id = domain.id;
    orm.name = domain.name;
    orm.slug = domain.slug;
    orm.createdAt = domain.createdAt;
    return orm;
  }
}
