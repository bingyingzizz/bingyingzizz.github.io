# 函数的上、下极限　`def.limsup-function`　·　续页（第 2 页）
[在星图里打开](../#n=def.limsup-function)　·　第 1 页 [nodes/def.limsup-function.md](./def.limsup-function.md)

## 陈述（续）
设 $f:E\to\overline{\mathbb R}$，$E\subseteq\mathbb R$，且 $a$ 是 $E$ 的聚点。定义函数在 $a$ 处的上、下极限为

$$\limsup_{x\to a}f(x)=\inf_{r>0}\sup_{x\in E,\,0<|x-a|<r}f(x),$$

$$\liminf_{x\to a}f(x)=\sup_{r>0}\inf_{x\in E,\,0<|x-a|<r}f(x).$$

若 $a$ 是 $E\cap(a,+\infty)$ 的聚点，则右侧上、下极限分别定义为

$$\limsup_{x\to a^+}f(x)=\inf_{r>0}\sup_{x\in E,\ a<x<a+r}f(x),$$

$$\liminf_{x\to a^+}f(x)=\sup_{r>0}\inf_{x\in E,\ a<x<a+r}f(x).$$

若 $a$ 是 $E\cap(-\infty,a)$ 的聚点，则把范围改成 $a-r<x<a$，得到 $x\to a^-$ 的上、下极限。
定义 $x\to+\infty$ 的上、下极限时要求 $E$ 无上界，内层范围改成 $x\in E,\ x>M$，外层遍历 $M>0$；定义 $x\to-\infty$ 的上、下极限时要求 $E$ 无下界，改成 $x\in E,\ x<-M$。内、外两层确界仍在扩充实数系 $\overline{\mathbb R}$ 中取。

> 续见 [nodes/def.limsup-function.3.md](./def.limsup-function.3.md)
