--REMOVE
DROP TABLE IF EXISTS education_quiz_option_translations CASCADE;
DROP TABLE IF EXISTS education_quiz_options CASCADE;
DROP TABLE IF EXISTS education_quiz_question_translations CASCADE;
DROP TABLE IF EXISTS education_quiz_questions CASCADE;
DROP TABLE IF EXISTS education_quizzes CASCADE;
DROP TABLE IF EXISTS favorite_education_materials CASCADE;
DROP TABLE IF EXISTS education_material_levels CASCADE;
DROP TABLE IF EXISTS education_material_translations CASCADE;
DROP TABLE IF EXISTS education_materials CASCADE;

DROP TABLE IF EXISTS with_url_education_materials CASCADE;
DROP TABLE IF EXISTS equipment CASCADE;

DROP TABLE IF EXISTS fishing_methods_fish CASCADE;
DROP TABLE IF EXISTS fishing_methods_en_translations CASCADE;
DROP TABLE IF EXISTS fishing_methods_pl_translations CASCADE;
DROP TABLE IF EXISTS fishing_methods CASCADE;

DROP TABLE IF EXISTS recipes_ingredients CASCADE;
DROP TABLE IF EXISTS ingredients_en_translations CASCADE;
DROP TABLE IF EXISTS ingredients_pl_translations CASCADE;
DROP TABLE IF EXISTS ingredients CASCADE;

DROP TABLE IF EXISTS recipes_fish CASCADE;
DROP TABLE IF EXISTS recipes_en_translations CASCADE;
DROP TABLE IF EXISTS recipes_pl_translations CASCADE;
DROP TABLE IF EXISTS recipes CASCADE;

DROP TABLE IF EXISTS fish_en_translations CASCADE;
DROP TABLE IF EXISTS fish_pl_translations CASCADE;
DROP TABLE IF EXISTS diets_fish CASCADE;
DROP TABLE IF EXISTS diets_en_translations CASCADE;
DROP TABLE IF EXISTS diets_pl_translations CASCADE;
DROP TABLE IF EXISTS diets CASCADE;
DROP TABLE IF EXISTS fish CASCADE;

DROP TABLE IF EXISTS fishing_areas_en_translations CASCADE;
DROP TABLE IF EXISTS fishing_areas_pl_translations CASCADE;
DROP TABLE IF EXISTS fishing_areas CASCADE;

DROP TABLE IF EXISTS user_records CASCADE;

DROP TABLE IF EXISTS users_roles CASCADE;
DROP TABLE IF EXISTS roles CASCADE;
DROP TABLE IF EXISTS users CASCADE;

DROP TABLE IF EXISTS eco_tips_pl_translations CASCADE;
DROP TABLE IF EXISTS eco_tips_en_translations CASCADE;

DROP TABLE IF EXISTS journal_catches CASCADE;
DROP TABLE IF EXISTS fishing_journals CASCADE;

DROP TABLE IF EXISTS alembic_version CASCADE;

DROP TABLE IF EXISTS fish_en_translations;

DROP TABLE IF EXISTS fish_translations CASCADE;

DROP TABLE IF EXISTS fish_en_translations CASCADE;
DROP TABLE IF EXISTS fish_pl_translations CASCADE;

DROP TABLE IF EXISTS diets_fish CASCADE;
DROP TABLE IF EXISTS diets_en_translations CASCADE;
DROP TABLE IF EXISTS diets_pl_translations CASCADE;
DROP TABLE IF EXISTS diets CASCADE;

DROP TABLE IF EXISTS fish CASCADE;

DROP TABLE IF EXISTS recipe_translations;
DROP TABLE IF EXISTS protected_catches;

DROP TABLE IF EXISTS eco_tips CASCADE;
DROP TABLE IF EXISTS eco_tip_translations CASCADE;



--CREATE

CREATE TABLE "users" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "login" varchar,
  "email" varchar,
  "password" varchar,
  "birthday" date,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "user_records" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "fish_id" integer,
  "total_length" float,
  "fork_length" float,
  "date" date,
  "description" text,
  "area_id" integer,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "roles" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "name" varchar,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "users_roles" (
  "user_id" INTEGER NOT NULL REFERENCES users(id),
  "role_id" INTEGER NOT NULL REFERENCES roles(id),
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ,
  PRIMARY KEY ("user_id", "role_id")
);


CREATE TABLE "fish" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "min_protection_length" float,
  "max_protection_length" float,
  "is_endangered" bool,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "fish_pl_translations" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "fish_id" integer,
  "habitat_id" integer,
  "name" varchar,
  "description" text,
  "appearance" text,
  "feeding_places" text,
  "preferences" text,
  "handling" text,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "fish_en_translations" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "fish_id" integer,
  "habitat_id" integer,
  "name" varchar,
  "description" text,
  "appearance" text,
  "feeding_places" text,
  "preferences" text,
  "handling" text,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "diets" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "diets_pl_translations" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "diet_id" integer,
  "name" varchar,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "diets_en_translations" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "diet_id" integer,
  "name" varchar,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "diets_fish" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "fish_id" integer,
  "diet_id" integer,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "fishing_methods" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "is_passive" bool,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "fishing_methods_pl_translations" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "fishing_method_id" integer,
  "name" varchar,
  "description" text,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "fishing_methods_en_translations" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "fishing_method_id" integer,
  "name" varchar,
  "description" text,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "fishing_methods_fish" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "fish_id" integer,
  "method_id" integer,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "recipes" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "recipes_pl_translations" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "recipe_id" int,
  "name" varchar,
  "content" text,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "recipes_en_translations" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "recipe_id" int,
  "name" varchar,
  "content" text,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "recipes_fish" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "fish_id" integer,
  "recipe_id" integer,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "fishing_areas" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "fishing_areas_pl_translations" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "fishing_area_id" integer,
  "name" varchar,
  "description" varchar,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "fishing_areas_en_translations" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "fishing_area_id" integer,
  "name" varchar,
  "description" varchar,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "with_url_education_materials" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "title" varchar,
  "url" varchar,
  "type" varchar,
  "description" text,
  "is_for_novice" bool,
  "is_for_expert" bool,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "equipment" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "name" varchar,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE education_materials (
    id BIGSERIAL PRIMARY KEY,
    material_type VARCHAR(50) NOT NULL,
    image_url TEXT,
    file_url TEXT,
    duration_minutes INTEGER,
    is_published BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL,
    modified_at TIMESTAMPTZ NULL
);

CREATE TABLE education_material_translations (
    id BIGSERIAL PRIMARY KEY,
    material_id BIGINT NOT NULL
        REFERENCES education_materials(id)
        ON DELETE CASCADE,
    language VARCHAR(10) NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    content TEXT,
    created_at TIMESTAMPTZ NOT NULL,
    modified_at TIMESTAMPTZ NULL,

    UNIQUE (material_id, language)
);

CREATE TABLE education_material_levels (
    id BIGSERIAL PRIMARY KEY,
    material_id BIGINT NOT NULL
        REFERENCES education_materials(id)
        ON DELETE CASCADE,
    level VARCHAR(50) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL,
    modified_at TIMESTAMPTZ NULL,

    UNIQUE (material_id, level)
);

CREATE TABLE education_quizzes (
    id BIGSERIAL PRIMARY KEY,
    material_id BIGINT NOT NULL UNIQUE
        REFERENCES education_materials(id)
        ON DELETE CASCADE,
    passing_score INTEGER NOT NULL,
    created_at TIMESTAMPTZ NOT NULL,
    modified_at TIMESTAMPTZ NULL
);

CREATE TABLE education_quiz_questions (
    id BIGSERIAL PRIMARY KEY,
    quiz_id BIGINT NOT NULL
        REFERENCES education_quizzes(id)
        ON DELETE CASCADE,
    position INTEGER NOT NULL,
    created_at TIMESTAMPTZ NOT NULL,
    modified_at TIMESTAMPTZ NULL,

    UNIQUE (quiz_id, position)
);

CREATE TABLE education_quiz_question_translations (
    id BIGSERIAL PRIMARY KEY,
    question_id BIGINT NOT NULL
        REFERENCES education_quiz_questions(id)
        ON DELETE CASCADE,
    language VARCHAR(10) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL,
    modified_at TIMESTAMPTZ NULL,

    UNIQUE (question_id, language)
);

CREATE TABLE education_quiz_options (
    id BIGSERIAL PRIMARY KEY,
    question_id BIGINT NOT NULL
        REFERENCES education_quiz_questions(id)
        ON DELETE CASCADE,
    position INTEGER NOT NULL,
    is_correct BOOLEAN NOT NULL,
    created_at TIMESTAMPTZ NOT NULL,
    modified_at TIMESTAMPTZ NULL,

    UNIQUE (question_id, position)
);

CREATE TABLE education_quiz_option_translations (
    id BIGSERIAL PRIMARY KEY,
    option_id BIGINT NOT NULL
        REFERENCES education_quiz_options(id)
        ON DELETE CASCADE,
    language VARCHAR(10) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL,
    modified_at TIMESTAMPTZ NULL,

    UNIQUE (option_id, language)
);

CREATE TABLE "favorite_education_materials" (
  "user_id" INTEGER NOT NULL,
  "material_id" BIGINT NOT NULL,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL,
  PRIMARY KEY ("user_id", "material_id")
);

CREATE TABLE "eco_tips_pl_translations" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "title" varchar,
  "description" text,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


CREATE TABLE "eco_tips_en_translations" (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "title" varchar,
  "description" text,
  "created_at" TIMESTAMPTZ NOT NULL,
  "modified_at" TIMESTAMPTZ NULL
);


ALTER TABLE "user_records"
  ADD FOREIGN KEY ("fish_id")
  REFERENCES "fish" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "user_records"
  ADD FOREIGN KEY ("area_id")
  REFERENCES "fishing_areas" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "fish_pl_translations"
  ADD FOREIGN KEY ("fish_id")
  REFERENCES "fish" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "fish_pl_translations"
  ADD FOREIGN KEY ("habitat_id")
  REFERENCES "fishing_areas" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "fish_en_translations"
  ADD FOREIGN KEY ("fish_id")
  REFERENCES "fish" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "fish_en_translations"
  ADD FOREIGN KEY ("habitat_id")
  REFERENCES "fishing_areas" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "diets_pl_translations"
  ADD FOREIGN KEY ("diet_id")
  REFERENCES "diets" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "diets_en_translations"
  ADD FOREIGN KEY ("diet_id")
  REFERENCES "diets" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "diets_fish"
  ADD FOREIGN KEY ("fish_id")
  REFERENCES "fish" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "diets_fish"
  ADD FOREIGN KEY ("diet_id")
  REFERENCES "diets" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "fishing_methods_pl_translations"
  ADD FOREIGN KEY ("fishing_method_id")
  REFERENCES "fishing_methods" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "fishing_methods_en_translations"
  ADD FOREIGN KEY ("fishing_method_id")
  REFERENCES "fishing_methods" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "fishing_methods_fish"
  ADD FOREIGN KEY ("fish_id")
  REFERENCES "fish" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "fishing_methods_fish"
  ADD FOREIGN KEY ("method_id")
  REFERENCES "fishing_methods" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "recipes_pl_translations"
  ADD FOREIGN KEY ("recipe_id")
  REFERENCES "recipes" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "recipes_en_translations"
  ADD FOREIGN KEY ("recipe_id")
  REFERENCES "recipes" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "recipes_fish"
  ADD FOREIGN KEY ("fish_id")
  REFERENCES "fish" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "recipes_fish"
  ADD FOREIGN KEY ("recipe_id")
  REFERENCES "recipes" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "fishing_areas_pl_translations"
  ADD FOREIGN KEY ("fishing_area_id")
  REFERENCES "fishing_areas" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "fishing_areas_en_translations"
  ADD FOREIGN KEY ("fishing_area_id")
  REFERENCES "fishing_areas" ("id")
  DEFERRABLE INITIALLY IMMEDIATE;


ALTER TABLE "education_material_translations"
  ADD FOREIGN KEY ("material_id")
  REFERENCES "education_materials" ("id")
  ON DELETE CASCADE;


ALTER TABLE "education_material_levels"
  ADD FOREIGN KEY ("material_id")
  REFERENCES "education_materials" ("id")
  ON DELETE CASCADE;


ALTER TABLE "favorite_education_materials"
  ADD FOREIGN KEY ("user_id")
  REFERENCES "users" ("id")
  ON DELETE CASCADE;


ALTER TABLE "favorite_education_materials"
  ADD FOREIGN KEY ("material_id")
  REFERENCES "education_materials" ("id")
  ON DELETE CASCADE;


ALTER TABLE "education_quizzes"
  ADD FOREIGN KEY ("material_id")
  REFERENCES "education_materials" ("id")
  ON DELETE CASCADE;


ALTER TABLE "education_quiz_questions"
  ADD FOREIGN KEY ("quiz_id")
  REFERENCES "education_quizzes" ("id")
  ON DELETE CASCADE;


ALTER TABLE "education_quiz_question_translations"
  ADD FOREIGN KEY ("question_id")
  REFERENCES "education_quiz_questions" ("id")
  ON DELETE CASCADE;


ALTER TABLE "education_quiz_options"
  ADD FOREIGN KEY ("question_id")
  REFERENCES "education_quiz_questions" ("id")
  ON DELETE CASCADE;


ALTER TABLE "education_quiz_option_translations"
  ADD FOREIGN KEY ("option_id")
  REFERENCES "education_quiz_options" ("id")
  ON DELETE CASCADE;

--RESET
INSERT INTO users(email, password, created_at, modified_at)
VALUES('admin@admin.com', '$2b$12$WX19jCZyaogfUwGspOznweK62Lmu1LpqTYreB/B09E9FbVtFfqDme', CURRENT_TIMESTAMP, null); -- Password: !SecretPassword4