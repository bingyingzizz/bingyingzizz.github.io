# 循环移位保持乘积为单位元的条件
`imp.cauchy-group-order` · 推出 · strong 边 · 根 `../`

`lem.p-group-fixed-count` 有限 p 群作用的不动点同余 + `prop.cyclic-model` 循环子群与元素的阶 + `def.group-action` 群作用 → `prop.cauchy-group-order` Cauchy 素数阶元素定理

令 $X$ 为满足 $x_1\cdots x_p=e$ 的有序 $p$ 元组全体。前 $p-1$ 项任取，最后一项唯一确定，故 $|X|=|G|^{p-1}$ 被 $p$ 整除。

把首项移到末尾后，乘积变成 $x_1^{-1}(x_1\cdots x_p)x_1=e$。做 $p$ 次移位回到原位，移位次数相加对应操作复合，零次移位为恒等，故得到 $\mathbb Z/p\mathbb Z$ 在 $X$ 上的作用。由 `lem.p-group-fixed-count`，不动元组数与 $|X|$ 模 $p$ 同余。因此不动元组数是 $p$ 的倍数。全为单位元的元组已给出一个，因而还有其他不动元组。

移位不变意味着每项相同，记为 $x\ne e$。于是 $x^p=e$，由循环子群的阶判据，$x$ 的阶整除 $p$ 且不等于一，只能是 $p$。
