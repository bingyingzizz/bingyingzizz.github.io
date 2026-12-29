# 经伴随同构比较单满性
`imp.counit-epi-iff-faithful` · 推出 · strong 边 · 根 `../`

`def.adjunction-unit` 单位与余单位 + `def.adjoint` 伴随函子 + `def.ff-faithful` 忠实 / 满 / 全忠实 + `def.mono` 单态射与满态射 + `prop.adjunction-opposite` 伴随的对偶 → `prop.counit-epi-iff-faithful` 余单位与忠实性

设 $F:\mathcal C\to\mathcal D$ 是 $G$ 的左伴随。按 `def.adjoint` 记伴随同构为
$$\Phi_{X,Z}:\operatorname{Hom}_{\mathcal D}(FX,Z)\xrightarrow{\sim}\operatorname{Hom}_{\mathcal C}(X,GZ).$$
对 $Y,Z\in\mathcal D$ 和 $h:Y\to Z$，由自然性及 `def.adjunction-unit`，
$$\Phi_{GY,Z}(h\circ\varepsilon_Y)=G(h)\circ\Phi_{GY,Y}(\varepsilon_Y)=G(h).$$
因此，预合成 $\varepsilon_Y$ 所给出的映射与 $h\mapsto G(h)$ 只相差一个双射。按 `def.mono`，固定 $Y$，$\varepsilon_Y$ 为满态射当且仅当对每个 $Z$，前一个映射均为单射。由 `def.ff-faithful` 再对所有 $Y$ 取全称量词，得到每个余单位分量均为满态射当且仅当 $G$ 忠实。

> 续见 proofs/imp.counit-epi-iff-faithful.2.md
