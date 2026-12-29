# 张量积表示双加性映射，内 Hom 与张量积伴随
`imp.topos-inverse-tensor` · 推出 · strong 边 · 根 `../`

`prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `def.tensor-abelian-sheaf` 阿贝尔层的张量积 + `def.internal-hom` 内 Hom + `prop.abelian-sheaf-tensor-construction` 阿贝尔层张量积的构造 + `lem.yoneda` 米田引理 → `prop.inverse-image-tensor` 逆像的张量公式与直像的内 Hom 公式

态射群依次同构于 $\mathrm{Hom}(f^{-1}B\otimes f^{-1}M,N)$、$\mathrm{Hom}(B\otimes M,f_*N)$，即到右端的态射群。这些双射对测试对象自然，故由 `lem.yoneda` 得同构。
