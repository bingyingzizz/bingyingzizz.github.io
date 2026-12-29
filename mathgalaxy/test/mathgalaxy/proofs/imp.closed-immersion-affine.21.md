# 用基本开集计算截面，再逐素理想检验满射
`imp.closed-immersion-affine` · 推出 · strong 边 · 根 `../`

`def.closed-immersion` 闭浸入 + `def.scheme` 概形 + `prop.affine-spectrum-stalks` 仿射谱的茎 + `prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `thm.localization-prime-correspondence` 局部化中的理想与素理想 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.maximal-prime` 极大理想是素理想 + `thm.module-localization-exact` 局部化是正合的 + `def.affine-spectrum` 仿射谱 + `def.locally-ringed-space` 局部环空间 + `def.stalk` 茎与芽 + `thm.sheaf-descent` 层的下降条件 → `prop.closed-immersion-affine` 闭浸入的仿射判据

$$0\longrightarrow A\longrightarrow\prod_kB_k\longrightarrow\prod_{k,l}(B_k)_{h_l}.$$
由 `thm.module-localization-exact`，在 $h$ 处局部化仍正合，而局部化与有限乘积交换（有限个分式可取共同分母，故自然比较映射为同构）。所得序列正是 $W_h$ 及其覆盖 $\{W_h\cap W_{h_k}\}$ 的层条件，故


> 续见 proofs/imp.closed-immersion-affine.22.md
