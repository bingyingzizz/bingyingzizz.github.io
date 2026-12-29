# 在自由群上识别求值配对，再用五引理证明自然同构
`imp.discrete-cond-dual-tensor` · 推出 · strong 边 · 根 `../`

`thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `prop.exact-sequence-topo-ab` 紧提升条件与凝聚态正合性 + `prop.exact-to-triangle` 正合列给出导出三角 + `prop.cohomological-functor-sequence` 三角的长正合列 + `thm.five-lemma` 五引理 + `prop.tensor-rhom-natural-map` 张量与导出 Hom 的配对 + `lem.rhom-torus-product` 圆群乘积到离散群的导出 Hom + `prop.rhom-ze-powers` 离散空间上自由模的导出 Hom + `prop.discrete-cond-rhom-constant` 离散群的导出张量积与内部 Hom 的有限生成条件 → `prop.rhom-dual-tensor` 离散对偶的导出 Hom 与导出张量

对 $F_1,F_0,M,F_1[1],F_0[1]$ 依次施加 $L$ 和 $R$，再取 $H^n$。由 `prop.cohomological-functor-sequence` 得两行正合列，竖箭头由自然性组成交换图。除中央项外四个竖箭头都是同构，由 `thm.five-lemma` 得 $H^n(\theta_M)$ 对所有 $n$ 都是同构，故 $\theta_M$ 是同构

> 续见 proofs/imp.discrete-cond-dual-tensor.11.md
