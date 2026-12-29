# 反射子范畴：余极限过反射，极限自动封闭
`imp.reflective-limits` · 推出 · strong 边 · 根 `../`

`prop.adjunction-triangles` 单位、余单位与三角等式 + `prop.adjunction-universal-arrows` 泛箭头与伴随 + `def.reflective-subcategory` 反射子范畴 + `def.limit` 极限/余极限 + `def.adjoint` 伴随函子 → `prop.reflective-limits` 反射子范畴里的极限

**极限。** 设 $p_j:L\to D'_j$ 是极限锥。$D'_j\in\mathcal{C}'$，由单位的泛性质有唯一的 $q_j:FL\to D'_j$ 使 $q_j\eta_L=p_j$，对图的每条箭头 $d:D^\prime_j\to D^\prime_k$，有 $(d q_j)\eta_L=d p_j=p_k$，因而 $d q_j=q_k$。这说明 $(q_j)$ 是锥。因此有唯一的 $r:FL\to L$ 使 $p_jr=q_j$。于是 $p_j(r\eta_L)=p_j$，故 $r\eta_L=1_L$。又 $(\eta_Lr)\eta_L=\eta_L$，而 $FL\in\mathcal{C}'$，由单位泛性质中的唯一性 $\eta_Lr=1_{FL}$。所以 $\eta_L$ 是同构。$FL$ 连同 $(q_j)$ 是 $\mathcal{C}$ 中的极限锥且各项在满子范畴 $\mathcal{C}'$ 中，故是 $\mathcal{C}'$ 中的极限。$\blacksquare$
