# 把两开集之交写成所含基元之并
`imp.topology-basis-criterion` · 推出 · strong 边 · 根 `../`

`def.topology-base` 基与子基 + `def.topology` 拓扑空间与开集 → `prop.topology-basis-criterion` 拓扑基的生成判据

**基。** 若已是基，把全空间与任意两基元之交分别写成基元的并即得两条件。反之，取所有基元的任意并。它们包含空并与全空间，并对任意并封闭。两这样的并集交中的每一点都属于左右各一个基元，由局部交条件，它属于含在此交内的某个基元。因此交正是其所含全体基元的并。所得拓扑以原族为基，且任何以该族为基的拓扑都恰由这些并组成。

> 续见 proofs/imp.topology-basis-criterion.2.md
