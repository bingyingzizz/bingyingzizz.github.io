# 从对偶生成树得到配对词，再归约到平方块与交换子块
`imp.combinatorial-classification-surfaces` · 推出 · strong 边 · 根 `../`

`lem.triangulated-surface-local` 剖分曲面的局部结构 + `def.polygon-representation` 多边形表示 + `prop.polygon-surface-orientation` 配边商的局部模型与定向判据 → `lem.combinatorial-classification-surfaces` 曲面的组合分类引理

**五、混合块。** 若有平方块又有交换子块，取最后一个平方块和紧随的交换子块。循环读时把其余部分合记为 $T$。将同向对公式先逆用一次，再正用两次，得到

$$cc\,ab\bar a\bar b\,T\sim ab\,c\,ba\,c\,T\sim bb\,a\bar c a c\,T\sim aa\,bb\,cc\,T.$$

第一步取 $X=ab,Y=ba,Z=T$，第二步提取两次出现的 $b$，第三步提取 $a$。循环移回原位置，每次恰少一个交换子块，最终只剩平方块。若从未出现同向对，第四步只产生交换子块或球面。这与第一步的定向判据一致，给出所列标准形。
