# 自由模的子模自由给出一步消解
`imp-link.pdvan-gldimpid` · 推出 · strong 边 · 根 `../`

`def.pid` 主理想整环 + `thm.mod-enough-projectives` 足够多投射对象 + `def.projective-dimension` 投射维数 + `def.projective-object` 投射 / 内射对象 + `def.global-dimension` 整体维数 + `thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `thm.vsbasis` 基扩充定理 → `cor.gldim-pid` 主理想整环的整体维数

整体维数是所有投射维数的上确界，故至多为一。域上由 `thm.vsbasis` 将空集扩充为基，故每个模都自由，整体维数为零。非域时取非零非单位 $a$。若 $R/(a)$ 投射，商映射有截面，但 $1+(a)$ 的截面像应被 $a$ 消去，只能为零，矛盾。因此 $R/(a)$ 投射维数为一。等价地，若分裂，则投影到 $(a)$ 是乘以非平凡幂等元，而整环中幂等元只有 $0,1$。特别地 $\mathbb Z$ 的整体维数为一。
