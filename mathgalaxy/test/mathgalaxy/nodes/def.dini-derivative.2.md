# Dini 导数　`def.dini-derivative`　·　续页（第 2 页）
[在星图里打开](../#n=def.dini-derivative)　·　第 1 页 [nodes/def.dini-derivative.md](./def.dini-derivative.md)

## 陈述（续）
设实值函数 $f$ 在 $x_0\in\mathbb R$ 的某个邻域内有定义，记差商 $Q(h)=(f(x_0+h)-f(x_0))/h$。取 $r_0>0$，使 $Q(h)$ 对 $0<|h|<r_0$ 都有定义。$Q$ 在零点右侧的上、下极限在扩充实数中按一般的上、下极限定义可写为：

$$\limsup_{h\to0^{+}}Q(h)=\inf_{0<r<r_0}\ \sup_{0<h<r}Q(h),\qquad \liminf_{h\to0^{+}}Q(h)=\sup_{0<r<r_0}\ \inf_{0<h<r}Q(h).$$

式中上、下确界均在扩充实数中取。把 $0<h<r$ 换成 $-r<h<0$，就得到左侧的 $\limsup_{h\to0^{-}}Q(h)$ 与 $\liminf_{h\to0^{-}}Q(h)$。$f$ 在 $x_0$ 处的四个 **Dini 导数**是

$$D^{+}f(x_0) = \limsup_{h \to 0^{+}} Q(h),\qquad D_{+}f(x_0) = \liminf_{h \to 0^{+}} Q(h),$$

$$D^{-}f(x_0) = \limsup_{h \to 0^{-}} Q(h),\qquad D_{-}f(x_0) = \liminf_{h \to 0^{-}} Q(h).$$

> 续见 [nodes/def.dini-derivative.3.md](./def.dini-derivative.3.md)
