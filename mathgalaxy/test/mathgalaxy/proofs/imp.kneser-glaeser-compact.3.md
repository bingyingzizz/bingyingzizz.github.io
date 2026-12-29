# 匹配 Taylor 多项式，再以局部有限的光滑权重延拓
`imp.kneser-glaeser-compact` · 推出 · strong 边 · 根 `../`

`prop.taylor-peano-multi` 多元 Taylor–Peano 公式 + `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `lem.kneser-glaeser-compact` Kneser–Glaeser 复合引理

因此对任意固定 $C$，若 $|x-a|,|x-b|\le Cr$ 且 $a,b\in A$，则
$$D^\alpha(P_a-P_b)(x)=o(r^{k-|\alpha|})\qquad(|\alpha|\le k). \qquad(1)$$
因为在 $B(x,r)$ 上两多项式之差一致为 $o(r^k)$。平移缩放到单位球后，次数不超过 $k$ 的多项式在原点的各阶导数由球上上确界乘固定常数控制：在球内取每轴 $k+1$ 个互异节点的直积网格，逐变量作 Lagrange 插值，所得有限个固定基多项式在原点的各阶导数有界，系数则都是网格上的函数值，故得此估计。

> 续见 proofs/imp.kneser-glaeser-compact.4.md
