from sqlalchemy import Table, Column, Integer, ForeignKey

from db import Base


fishing_method_rigs = Table(
    'fishing_method_rigs',
    Base.metadata,
    Column(
        'fishing_method_id',
        Integer,
        ForeignKey('fishing_methods.id', ondelete='CASCADE'),
        primary_key=True,
    ),
    Column(
        'fishing_rig_id',
        Integer,
        ForeignKey('fishing_rigs.id', ondelete='CASCADE'),
        primary_key=True,
    ),
)


fishing_technique_rigs = Table(
    'fishing_technique_rigs',
    Base.metadata,
    Column(
        'fishing_technique_id',
        Integer,
        ForeignKey('fishing_techniques.id', ondelete='CASCADE'),
        primary_key=True,
    ),
    Column(
        'fishing_rig_id',
        Integer,
        ForeignKey('fishing_rigs.id', ondelete='CASCADE'),
        primary_key=True,
    ),
)