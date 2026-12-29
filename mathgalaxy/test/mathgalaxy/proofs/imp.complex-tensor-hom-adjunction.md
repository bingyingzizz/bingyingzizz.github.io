# 逐次数转置与两边微分的符号比较
`imp.complex-tensor-hom-adjunction` · 推出 · strong 边 · 根 `../`

`def.tensor-complex` 复形的张量积 + `def.hom-complex` 普通 Hom 复形 + `def.internal-hom-complex` 内部 Hom 复形 + `def.product` 积 / 余积 + `def.adjoint` 伴随函子 + `def.homotopy` 同伦 → `prop.complex-tensor-hom-adjunction` 复形张量与 Hom 的伴随

按 `def.hom-complex` 和 `def.tensor-complex`，一个次数为 $n$ 的普通 Hom 元素由族
$$F_{p,q}:C^p\otimes Q^q\longrightarrow I^{p+q+n}.$$
给定，这是将从每度余积出发的态射分解为各分量，且所有 $p,q\in\mathbb Z$ 的族不要求有限支撑。由对象层的自然张量–内 Hom 伴随，每项唯一转置为
$$G_{p,q}:C^p\longrightarrow\underline{\operatorname{Hom}}_{\mathcal A}(Q^q,I^{p+q+n}).$$
再按 `def.internal-hom-complex` 对 $q$ 取积，恰为次数 $n$ 的右边普通 Hom 元素；逆转置还原原族。自然性来自原伴随与积和余积的万有性质。

> 续见 proofs/imp.complex-tensor-hom-adjunction.2.md
