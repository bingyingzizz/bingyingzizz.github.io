# 逐次数转置与两边微分的符号比较
`imp.complex-tensor-hom-adjunction` · 推出 · strong 边 · 根 `../`

`def.tensor-complex` 复形的张量积 + `def.hom-complex` 普通 Hom 复形 + `def.internal-hom-complex` 内部 Hom 复形 + `def.product` 积 / 余积 + `def.adjoint` 伴随函子 + `def.homotopy` 同伦 → `prop.complex-tensor-hom-adjunction` 复形张量与 Hom 的伴随

比较微分。在张量一侧，次数 $n+1$ 的微分分量为
$$(\partial F)_{p,q}=d_I F_{p,q}-(-1)^n F_{p+1,q}(d_C^p\otimes1)-(-1)^{n+p}F_{p,q+1}(1\otimes d_Q^q).$$
这里每项以 $I$ 的相应度微分和显式给出的 $C,Q$ 微分为准。另一侧转置族的内层 Hom 次数是 $p+n$：内层微分提供第一项和系数 $-(-1)^{p+n}$ 的第三项，外层普通 Hom 微分提供系数 $-(-1)^n$ 的第二项。由伴随自然性，三项逐项转置相同，故两边逐度的双射是复形同构。

> 续见 proofs/imp.complex-tensor-hom-adjunction.3.md
