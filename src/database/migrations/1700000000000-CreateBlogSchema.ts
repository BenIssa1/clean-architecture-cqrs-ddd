import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateBlogSchema1700000000000 implements MigrationInterface {
  name = 'CreateBlogSchema1700000000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "users" (
        "id"            UUID          NOT NULL DEFAULT gen_random_uuid(),
        "email"         VARCHAR(255)  NOT NULL,
        "username"      VARCHAR(50)   NOT NULL,
        "password_hash" VARCHAR(255)  NOT NULL,
        "bio"           TEXT,
        "created_at"    TIMESTAMPTZ   NOT NULL DEFAULT now(),
        CONSTRAINT "PK_users" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_users_email"    UNIQUE ("email"),
        CONSTRAINT "UQ_users_username" UNIQUE ("username")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "posts" (
        "id"         UUID         NOT NULL DEFAULT gen_random_uuid(),
        "title"      VARCHAR(200) NOT NULL,
        "slug"       VARCHAR(255) NOT NULL,
        "content"    TEXT         NOT NULL,
        "author_id"  UUID         NOT NULL,
        "published"  BOOLEAN      NOT NULL DEFAULT false,
        "created_at" TIMESTAMPTZ  NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMPTZ  NOT NULL DEFAULT now(),
        CONSTRAINT "PK_posts"      PRIMARY KEY ("id"),
        CONSTRAINT "UQ_posts_slug" UNIQUE ("slug"),
        CONSTRAINT "FK_posts_author" FOREIGN KEY ("author_id") REFERENCES "users"("id") ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "comments" (
        "id"         UUID        NOT NULL DEFAULT gen_random_uuid(),
        "content"    TEXT        NOT NULL,
        "post_id"    UUID        NOT NULL,
        "author_id"  UUID        NOT NULL,
        "created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
        CONSTRAINT "PK_comments" PRIMARY KEY ("id"),
        CONSTRAINT "FK_comments_post"   FOREIGN KEY ("post_id")   REFERENCES "posts"("id")  ON DELETE CASCADE,
        CONSTRAINT "FK_comments_author" FOREIGN KEY ("author_id") REFERENCES "users"("id")  ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`CREATE INDEX "IDX_posts_author_id"   ON "posts"    ("author_id")`);
    await queryRunner.query(`CREATE INDEX "IDX_posts_published"   ON "posts"    ("published")`);
    await queryRunner.query(`CREATE INDEX "IDX_comments_post_id"  ON "comments" ("post_id")`);
    await queryRunner.query(`CREATE INDEX "IDX_comments_author_id" ON "comments" ("author_id")`);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "comments"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "posts"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "users"`);
  }
}
