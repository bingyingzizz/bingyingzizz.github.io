# 单形积分、细分与两次开覆盖比较
`imp.mf2-de-rham` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.wellordering` 良序定理 + `def.bicomplex` 双复形 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `thm.smooth-partition-unity` 光滑单位分解 + `lem.poincare-lemma` Poincaré 引理 + `thm.homotopy-invariance` 同伦不变性 + `lem.small-chains` 小链定理 + `lem.subdivision-mesh` 重分网径估计 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.vsbasis` 基扩充定理 + `lem.bicomplex-total-comparison` 第一象限双复形的比较 + `lem.simplex-stokes` 光滑单形的 Stokes 公式 + `def.smooth-singular-complex` 光滑奇异单形链 → `thm.de-rham` de Rham 定理

写 $e_q$ 为标准仿射单形，$b_q$ 为其重心。在仿射链上，前插顶点 $b$ 的锥算子满足 $\partial(b*c)=c-b*(\partial c)$（零次用增广边界），直接按删点公式可验。取 $Se_0=e_0$、$Te_0=0$，递归令
$$Se_q=b_q*(S\partial e_q),\qquad Te_q=b_q*(e_q-Se_q-T\partial e_q)\quad(q>0).$$
边界各面上的算子由低

> 续见 proofs/imp.mf2-de-rham.7.md
