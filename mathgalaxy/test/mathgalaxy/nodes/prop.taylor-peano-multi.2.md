# 多元 Taylor–Peano 公式　`prop.taylor-peano-multi`　·　续页（第 2 页）
[在星图里打开](../#n=prop.taylor-peano-multi)　·　第 1 页 [nodes/prop.taylor-peano-multi.md](./prop.taylor-peano-multi.md)

## 陈述（续）
设 $U\subseteq\mathbb R^n$ 开，$f:U\to\mathbb R^m$ 为 $C^k$，$k\ge1$ 为整数。对任意非空紧集 $K\subset U$，所有 $a\in K$ 及足够小的增量 $h$ 均有
$$f(a+h)=\sum_{|\alpha|\le k}\frac{\partial^\alpha f(a)}{\alpha!}h^\alpha+R(a,h),$$
其中余项在展开点上是一致的 Peano 小量：
$$\lim_{r\downarrow0}\sup_{a\in K,\,0<\|h\|\le r}\frac{\|R(a,h)\|}{\|h\|^k}=0.$$
特别地，在 $C^1$ 假设下有一阶展开
$$f(a+h)=f(a)+Df(a)h+o(\|h\|).$$
对 $C^2$ 实值函数，二阶展开为
$$f(a+h)=f(a)+Df(a)h+\tfrac12 h^{\mathsf T}H_f(a)h+o(\|h\|^2).$$

> 续见 [nodes/prop.taylor-peano-multi.3.md](./prop.taylor-peano-multi.3.md)
