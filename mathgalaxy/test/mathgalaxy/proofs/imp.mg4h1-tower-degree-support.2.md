# 两层的基逐对相乘，反向限制线性无关组的长度
`imp.mg4h1-tower-degree-support` · 推出 · strong 边 · 根 `../`

`def.vs` 代数基 + `thm.dimension` 维数良定义 + `thm.steinitz` Steinitz 交换引理 → `thm.tower-degree` 有限扩张的塔式次数公式

**整体有限推出两层有限。** 设 $[K:F]=n<\infty$。取 $E$ 的一组 $F$-基。它的任意有限子集在 $K$ 中仍在 $F$ 上线性无关，由 `thm.steinitz`，至多含 $n$ 个元素。因此这组基有限，即 $E/F$ 有限。再取 $K$ 的一组 $E$-基。$K$ 的 $n$ 元 $F$-基也在 $E$ 上张成 $K$，故由 `thm.steinitz`，这组 $E$-基的任意有限子集同样至多含 $n$ 个元素。因此 $K/E$ 有限。

> 整个扩张有限等价于塔中两层都有限，此时 $[K:F]=[K:E][E:F]$。
