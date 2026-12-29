# 写成有限覆盖的逆极限
`imp.stone-constant-acyclic` · 推出 · strong 边 · 根 `../`

`def.condensed-set` 凝聚态集 + `def.cech-complex` Čech 复形 + `prop.discrete-iff-constant` 离散即常 + `prop.cech-section-vanishing` 带截面的覆盖上 Čech 零调 + `prop.cond-stone-cech-acyclic-criterion` Stone 覆盖的凝聚态零调判据 + `thm.stone-profinite` Stone ⟺ 投射有限 + `prop.stone-clopen-refinement` Stone 空间的闭开加细 → `lem.stone-constant-acyclic` Stone 上常系数零调

**Čech 复形正合。** $S,S'$ 有限时 $f$ 有截面，由 `def.cech-complex` 写出的增广 Čech 复形
$$0\to C(S,A)\to C(S',A)\to C(S'\times_SS',A)\to\cdots$$
由 `prop.cech-section-vanishing` 有收缩同伦。一般情形由 `thm.stone-profinite` 把两端写成有限闭开分割的逆极限。取两端相容的分割：源分割细化目标分割的逆像；它们按共同加细定向，且满射 $f$ 诱导有限集满射 $f_k:S'_k\twoheadrightarrow S_k$。相容的有限层神经元组逐坐标给出极限点；坐标像在每个有限目标层中相等，

> 续见 proofs/imp.stone-constant-acyclic.3.md
