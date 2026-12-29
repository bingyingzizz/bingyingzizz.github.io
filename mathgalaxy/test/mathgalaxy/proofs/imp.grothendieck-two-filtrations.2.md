# 对 $F(I^\bullet)$ 应用超上同调谱序列，再用零调性识别收敛靶
`imp.grothendieck-two-filtrations` · 推出 · strong 边 · 根 `../`

`prop.hypercohomology-spectral` 下有界复形的超上同调谱序列 + `def.right-derived-functor` 左/右导出函子 + `prop.right-derived-zero-left-exact` 零次右导出的左正合性 + `def.f-acyclic` F-零调对象 + `prop.leray-acyclicity` Leray 零调性 → `cor.grothendieck-spectral` Grothendieck 谱序列

再识别收敛靶。由假设，每一项 $K^q=F(I^q)$ 都是 `def.f-acyclic` 意义下的右 $G$-零调对象，所以由 `prop.leray-acyclicity`，自然比较 $G(K)\to RG(K)$ 是同构。又 $G(K)=(G\circ F)(I^\bullet)$，故
$$H^n(RG(K))\cong H^n\bigl((G\circ F)(I^\bullet)\bigr)=R^n(G\circ F)(M).$$
