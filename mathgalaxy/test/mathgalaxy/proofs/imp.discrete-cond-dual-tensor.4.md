# 在自由群上识别求值配对，再用五引理证明自然同构
`imp.discrete-cond-dual-tensor` · 推出 · strong 边 · 根 `../`

`thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `prop.exact-sequence-topo-ab` 紧提升条件与凝聚态正合性 + `prop.exact-to-triangle` 正合列给出导出三角 + `prop.cohomological-functor-sequence` 三角的长正合列 + `thm.five-lemma` 五引理 + `prop.tensor-rhom-natural-map` 张量与导出 Hom 的配对 + `lem.rhom-torus-product` 圆群乘积到离散群的导出 Hom + `prop.rhom-ze-powers` 离散空间上自由模的导出 Hom + `prop.discrete-cond-rhom-constant` 离散群的导出张量积与内部 Hom 的有限生成条件 → `prop.rhom-dual-tensor` 离散对偶的导出 Hom 与导出张量

**自由情形。** 设 $M=\mathbb{Z}^{(A)}$。其中 $|A|<\kappa$。左端是 $\bigoplus_{a\in A}\operatorname{RHom}(T,N)$。右端由 `prop.rhom-ze-powers` 是 $\operatorname{RHom}(T^{A},N)$。第 $a$ 个含入 $\mathbb{Z}\to\mathbb{Z}^{(A)}$ 在 $\operatorname{RHom}(-,T)$ 下诱导投影 

> 续见 proofs/imp.discrete-cond-dual-tensor.5.md
