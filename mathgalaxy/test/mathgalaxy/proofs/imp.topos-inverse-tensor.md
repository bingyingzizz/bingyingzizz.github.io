# 张量积表示双加性映射，内 Hom 与张量积伴随
`imp.topos-inverse-tensor` · 推出 · strong 边 · 根 `../`

`prop.topos-morphism-abelian-adjunction` 拓扑斯态射在阿贝尔群上给出伴随 + `def.tensor-abelian-sheaf` 阿贝尔层的张量积 + `def.internal-hom` 内 Hom + `prop.abelian-sheaf-tensor-construction` 阿贝尔层张量积的构造 + `lem.yoneda` 米田引理 → `prop.inverse-image-tensor` 逆像的张量公式与直像的内 Hom 公式

对任意阿贝尔层 $A$，从 $M\times P$ 到 $f_*A$ 的双加性映射（对每个变量分别保持加法）与从 $f^{-1}M\times f^{-1}P$ 到 $A$ 的双加性映射自然对应：底层伴随保持这两组加法等式，因为逆像保有限积且单位、余单位与加法相容。由 `prop.abelian-sheaf-tensor-construction`，用张量积表示这两类映射，再用阿贝尔层伴随，两边到任意 $A$ 的态射自然对应，由米田引理即得第二式。以任意阿贝尔层 $B$ 测试第一式，由逆像与直像的伴随、张量与内 Hom 的伴随及第二式，从 $B$ 到第一式左端的

> 续见 proofs/imp.topos-inverse-tensor.2.md
