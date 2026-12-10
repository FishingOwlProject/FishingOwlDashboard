from enum import StrEnum


class PublicationStatus(StrEnum):
  PUBLISHED = "published"
  UNPUBLISHED = "unpublished"
  ALL = "all"