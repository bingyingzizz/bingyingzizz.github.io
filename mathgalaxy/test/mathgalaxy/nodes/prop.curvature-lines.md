# 曲率线网　`prop.curvature-lines`
曲率线网的判别法
layer 41 · 命题 · 曲面论 · 微分几何
[在星图里打开](../#n=prop.curvature-lines)　·　[节点索引](../index.md)

一条正则曲线的切向量处处沿主方向时，称它为**曲率线**。若两族坐标曲线都是曲率线，就称这个参数网为**曲率线网**。

在没有脐点的参数区域上，参数网是曲率线网当且仅当第一基本形式和第二基本形式同时没有交叉项，即
$$F=M=0.$$
此时沿 $r_u,r_v$ 的主曲率分别是 $k_u=L/E$ 和 $k_v=N/G$。

一般地，正则曲线 $t\mapsto r(u(t),v(t))$ 是曲率线当且仅当
$$(EM-FL)\dot u^2+(EN-GL)\dot u\dot v+(FN-GM)\dot v^2=0.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.curvature-lines.2.md)

refs: M. P. do Carmo, Differential Geometry of Curves and Surfaces (1976), §3-2, Definition 5 and Proposition 3, p. 145; §3-3, equation (8), p. 161

> 说明见 `notes/prop.curvature-lines.md`

引用：`prop.curvature-lines`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
