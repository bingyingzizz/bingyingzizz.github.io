# 粘合相容截面，再用收敛序列检测加法映射的连续性
`imp.banach-condensed-descent` · 推出 · strong 边 · 根 `../`

`prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `def.condensed-abelian-group` 凝聚态阿贝尔群 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 → `prop.banach-as-condensed` Banach 空间都是凝聚态阿贝尔群

**连续性和实线性。** 若 $x_n\to x$，在可数、因而界内的紧空间 $S=\{0\}\cup\{1/n:n\ge1\}$ 上令 $f(0)=x$、$f(1/n)=x_n$。因为 $\varphi_S(f)=T\circ f$ 连续，故 $T(x_n)\to T(x)$。赋范空间可度量，因而 $T$ 连续。加法性先给出整数齐次性，再由 $nT(x/n)=T(x)$ 得到有理齐次性。令有理数趋于任意实数，连续性给出实齐次性。由线性映射的连续有界等价定理，$T$ 有界。前面的逐点等式说明两个构造互逆。
