# 米田双射给出全忠实，逐点比较给出保极限
`imp.yoneda-embedding` · 推出 · strong 边 · 根 `../`

`prop.natural-iso-pointwise` 自然变换的逐点可逆判据 + `lem.yoneda` 米田引理 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `prop.representable-preserves-limits` 可表函子保所有极限 → `prop.yoneda-embedding` 米田嵌入

对 $f:X\to Y$，令 $(h_f)_Z(u)=fu$。结合律给出对 $Z$ 的自然性，且 $h_{gf}=h_g h_f$、$h_{1_X}=1_{h_X}$，所以这给出函子。把米田引理用于反范畴，得到自然双射 $\operatorname{Nat}(h_X,h_Y)\cong h_Y(X)=\operatorname{Hom}(X,Y)$。逆映射正是把 $f$ 送到后复合 $h_f$，故嵌入全忠实。

> 续见 proofs/imp.yoneda-embedding.2.md
