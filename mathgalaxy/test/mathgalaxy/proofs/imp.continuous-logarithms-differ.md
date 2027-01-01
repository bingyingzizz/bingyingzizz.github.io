# 连续差落在离散的周期格，连通性迫使常值
`imp.continuous-logarithms-differ` · 推出 · strong 边 · 根 `../`

`prop.exp-universal-cover` 复指数的万有覆叠 + `prop.connected-image-closure` 连通的像与闭包 + `def.connected` 连通与连通分量 → `prop.continuous-logarithms-differ` 连通空间上对数分支的差

由 `prop.exp-universal-cover` 的纤维公式，对每个 $x\in X$ 有 $L_1(x)-L_2(x)\in2\pi i\mathbb Z$。此差连续。由 `prop.connected-image-closure`，它的像连通，而 $2\pi i\mathbb Z$ 是离散集，非空连通子集只能是单点。故存在整数 $k$ 使差恒为 $2\pi i k$，且因 $X$ 非空，$k$ 唯一。

> 非空保证常值所对应的整数唯一；不需要局部道路连通或全纯性。
