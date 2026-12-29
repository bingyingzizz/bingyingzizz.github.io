# 离散对数　`def.discrete-log`　·　说明
根 `../`

由 `prop.cyclic-model`，以原根 $g$ 为底的幂映射从 $\mathbb Z/\varphi(n)\mathbb Z$ 到单位群是群同构；其逆映射给出离散对数的剩余类，再取区间 $0\le k<\varphi(n)$ 内的代表元得到定义中的整数 $k$。因此存在且唯一，且
$$\log_g(ab)\equiv\log_g a+\log_g b\pmod{\varphi(n)}.$$
这和实对数的乘积法则相似，但两边是在模 $\varphi(n)$ 的剩余类群中相等；取标准整数代表元后，一般并非整数等式。当 $n=1$ 时，唯一标准指数为零。

用重复平方计算 $g^k$ 只需随指数位数线性增长的模乘次数，即 $O(\log k)$（$k\ge2$）。反过来，给定 $a$ 求 $k$ 是离散对数问题。难度与所选群有关。Diffie–Hellman 和 ElGamal 的安全性还涉及各自具体的计算假设。
