# 按重心坐标分层得到唯一的面链表示
`imp.subdivision-realization` · 推出 · strong 边 · 根 `../`

`def.barycentric-subdivision` 重心重分 + `def.simplicial-complex` 单纯复形 + `prop.pasting-closed-cover` 有限闭覆盖的粘贴引理 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `lem.subdivision-realization` 重分实现同胚

**覆盖与唯一性。** 设点的正重心坐标依次为 $t_1\ge\cdots\ge t_k>0$，令 $t_{k+1}=0$。记前 $i$ 个顶点张成的面为 $F_i$，其重心为 $b_i$。则
$$x=\sum_{i=1}^k i(t_i-t_{i+1})b_i.$$
系数非负，和为一，第 $j$ 个坐标为 $\sum_{i\ge j}(t_i-t_{i+1})=t_j$。并列坐标之间的系数为零。反过来，嵌套面重心的正凸组合中，越早进入面链的顶点坐标越大，同一步进入的坐标相等。因此正系数对应的面恰是各坐标层的上水平集，系数也被上式唯一确定。逐片仿射映射在公共面上一致，由 `prop.pasting-closed-cover`，有限闭覆盖保证连续。源空间是有限

> 续见 proofs/imp.subdivision-realization.2.md
