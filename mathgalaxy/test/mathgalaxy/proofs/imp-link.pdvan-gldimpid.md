# 自由模的子模自由给出一步消解
`imp-link.pdvan-gldimpid` · 推出 · strong 边 · 根 `../`

`def.pid` 主理想整环 + `thm.mod-enough-projectives` 足够多投射对象 + `def.projective-dimension` 投射维数 + `def.projective-object` 投射 / 内射对象 + `def.global-dimension` 整体维数 + `thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `thm.vsbasis` 基扩充定理 → `cor.gldim-pid` 主理想整环的整体维数

由 `thm.mod-enough-projectives` 取自由模满射 $L\to M$，核为 $K$。由 `thm.pid-free-submodule`，$K$ 是自由模。于是 $0\to K\to L\to M\to0$ 是长度至多一的自由消解。自由模由基向量的逐个提升满足投射性，故也为投射消解。

> 续见 proofs/imp-link.pdvan-gldimpid.2.md
