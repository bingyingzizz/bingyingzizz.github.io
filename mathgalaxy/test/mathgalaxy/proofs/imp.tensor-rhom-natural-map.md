# 组合求值配对与复合配对
`imp.tensor-rhom-natural-map` · 推出 · strong 边 · 根 `../`

`prop.derived-abelian-sheaf-tensor-hom-adjunction` 阿贝尔层的导出张量与内 Hom 伴随 → `prop.tensor-rhom-natural-map` 张量与导出 Hom 的配对

**所用框架。** 由导出张量与内 Hom 的伴随及导出张量的结合与对称，对 Grothendieck 拓扑斯的任意阿贝尔层复形有自然同构
$$\operatorname{Hom}_D(A\otimes^{\mathbf L}X,N)\cong\operatorname{Hom}_D(X,\operatorname{RHom}(A,N)).$$
此处所有内层 $\operatorname{RHom}$ 都取内部导出 Hom；外层 $\operatorname{Hom}_D$ 是导出范畴态射集。

**两个求值。** 按上述伴随，内部 Hom 上的恒等映射对应于内部 Hom 在右的求值。第一种求值先用导出张量的对称同构把内部 Hom 换到右侧，再作求值。第二种求值直接由该伴随得到： $\mathrm{ev}_1:\operatorname{RHom}(M,P)\otimes^{\mathbf{L}}M\to P$ 与 $\mathrm{ev}_2:P\otimes^{\mathbf{L}}\operatorname{RHom}(P,N)\to N$。

> 续见 proofs/imp.tensor-rhom-natural-map.2.md
