from enum import StrEnum


class EducationMaterialType(StrEnum):
  VIDEO = "video"
  PDF = "pdf"
  IMAGE = "image"
  COURSE = "course"
  QUIZ = "quiz"
  GUIDE = "guide"
  ALL = "all"