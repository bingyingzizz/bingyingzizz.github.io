# 用 Bézout 恒等式构造逆元并计数
`imp.zmodn-units` · 推出 · strong 边 · 根 `../`

`thm.bezout` Bézout 恒等式 + `def.zmodn` 剩余类环 + `def.euler-phi` Euler 函数 + `thm.int-division` 整数的带余除法 → `prop.zmodn-units` 剩余类环的单位群

模 $n$ 时，$[a][u]=[1]$ 等价于存在整数 $v$ 使 $au+nv=1$。由 Bézout 恒等式，存在这样的 $u,v$ 当且仅当 $\gcd(a,n)=1$。由带余除法，$0$ 到 $n-1$ 恰各代表一类，把 $0$ 换为 $n$ 后仍然如此。因此可逆类的个数按定义就是 $\varphi(n)$。当 $n=1$ 时唯一的类就是单位元，结论仍成立。
