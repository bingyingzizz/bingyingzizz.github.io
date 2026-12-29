# 在代表元公式中逐页作用链映射
`imp.filtered-complex-spectral-natural` · 推出 · strong 边 · 根 `../`

`thm.filtered-complex-spectral` 过滤复形给出谱序列 + `prop.filtered-complex-exact-couple` 过滤复形给出正合偶 + `prop.induced-cohomology-filtration` 上同调的诱导过滤 + `def.spectral-sequence-morphism` 谱序列的态射 + `prop.spectral-sequence-comparison` 谱序列比较定理 → `prop.filtered-complex-spectral-natural` 过滤复形谱序列的自然性

**以后各页。** 对 $r\ge1$，用 `prop.filtered-complex-exact-couple` 的公式
$$E_r^{p,q}=Z_r^{p,q}/(B_r^{p,q}+Z_{r-1}^{p+1,q-1}),\qquad d_r[x]=[dx].$$
由 $fd=df$ 和 $f(F^pK)\subseteq F^pL$，$f$ 把 $Z_r,B_r,Z_{r-1}$ 分别送入 $L$ 的相应子对象，故 $f_r[x]=[fx]$ 良定义，且 $f_rd_r[x]=[f(dx)]=[d(fx)]=d_rf_r[x]$。同构 $E_{r+1}\cong H(E_r,d_r)$ 把 $x\in Z_{r+1}$ 的类对应到同一个 $x$ 在 $\ker d_r$ 中的类，因此 $f_{r+1}$ 就是 $f_r$ 在上同调上诱导的态射。这满足 

> 续见 proofs/imp.filtered-complex-spectral-natural.3.md
