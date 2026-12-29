# 粘合相容截面，再用收敛序列检测加法映射的连续性
`imp.banach-condensed-descent` · 推出 · strong 边 · 根 `../`

`prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `def.condensed-abelian-group` 凝聚态阿贝尔群 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 → `prop.banach-as-condensed` Banach 空间都是凝聚态阿贝尔群

**确定态射。** 有界实线性映射 $T$ 连续，后复合 $f\mapsto T\circ f$ 保持加法且与预复合交换，给出态射。反之对态射 $\varphi$，置 $T=\varphi_{\mathrm{pt}}:E\to F$，它是加法群同态。对每个点 $s:\mathrm{pt}\to S$ 用自然性可知 $\varphi_S(f)(s)=T(f(s))$。

> 续见 proofs/imp.banach-condensed-descent.3.md
