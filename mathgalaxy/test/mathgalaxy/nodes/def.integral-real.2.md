# 扩充实值函数的积分　`def.integral-real`　·　续页（第 2 页）
[在星图里打开](../#n=def.integral-real)　·　第 1 页 [nodes/def.integral-real.md](./def.integral-real.md)

## 陈述（续）
固定测度空间 $(X,\mathcal M,\mu)$。设 $f:X\to\overline{\mathbb R}$ 可测。定义正部和负部

$$f^+=\max(f,0),\qquad f^-=\max(-f,0).$$

二者皆属于 $L^+$，逐点 $f=f^+-f^-$、$|f|=f^++f^-$，且不同时为正。当 $\int f^+$ 与 $\int f^-$ 至少一个有限时，定义

$$\int f\,d\mu:=\int f^+\,d\mu-\int f^-\,d\mu.$$

该值属于扩充实数系；若两项都无穷则积分未定义。二者均有限时，$f$ 可积。

> 续见 [nodes/def.integral-real.3.md](./def.integral-real.3.md)
