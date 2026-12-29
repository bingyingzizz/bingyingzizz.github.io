# 延长素数阶基向量，分裂出全部挠元
`imp.divisible-group-classification` · 推出 · strong 边 · 根 `../`

`def.divisible-group` 可除群 + `thm.vsbasis` 基扩充定理 + `prop.prufer-realizations-divisible` Prüfer 群的模型与可除性 + `thm.pid-injective-divisible` 内射等价于可除 + `prop.injective-splitting` 内射的单射可裂 + `thm.dimension` 维数良定义 → `thm.divisible-group-classification` 可除群分类

在 $V$ 上每个非零整数乘法都可逆。定义 $(a/b)v$ 为 $bw=av$ 的唯一解 $w$。换分数表示时同乘两个分母即可验证解相同。加法与乘法公理同样在清除分母后归结为整数模公理。于是 $V$ 是有理向量空间，取基便得 $V\cong\mathbb Q^{(I)}$。

反向时 $\mathbb Q$ 的非零整数乘法可逆，Prüfer 群可除已证；由同一有限支撑论证，每个这样的直和都可除。群同构保持 $D[p]$ 和挠子群，在对应的向量空间上也保持标量乘法。由 `thm.dimension`，这些维数与基的选择无关，所以重数由群本身确定。
