# 按有限支撑的基展开延拓
`imp.linear-extension-basis` · 推出 · strong 边 · 根 `../`

`prop.basis-unique-expansion` 基的唯一表示判据 → `prop.linear-extension-basis` 由基上的值确定线性映射

由基的唯一表示判据，任意 $v\in V$ 有唯一的有限支撑展开 $v=\sum_{b\in B}a_bb$。令
$$T(v)=\sum_{b\in B}a_b f(b).$$
右边只有有限个非零项，且系数由 $v$ 确定。取单个基向量就得到 $T(b)=f(b)$。

若 $w$ 的系数为 $c_b$，则 $v+tw$ 的系数是 $a_b+tc_b$，支撑包含在原来两个有限支撑的并中。代入公式便有 $T(v+tw)=T(v)+tT(w)$。任何线性延拓都必须把有限线性组合送到像的相应组合，故只能是这个 $T$。

> 在定义域的一组基上任意指定陪域中的值，就确定了唯一的线性映射。
