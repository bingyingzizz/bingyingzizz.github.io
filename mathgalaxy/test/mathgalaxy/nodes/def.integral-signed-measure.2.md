# 对符号测度与复测度的积分　`def.integral-signed-measure`　·　续页（第 2 页）
[在星图里打开](../#n=def.integral-signed-measure)　·　第 1 页 [nodes/def.integral-signed-measure.md](./def.integral-signed-measure.md)

## 陈述（续）
设 $\nu$ 是可测空间 $(X,\mathcal M)$ 上的符号测度或复测度，$f$ 是实值或复值可测函数。若 $\int |f|\,d|\nu|<\infty$，则称 $f$ 关于 $\nu$ **可积**，并记 $L^1(\nu):=L^1(|\nu|)$。此时按下面两种情形定义积分。

若 $\nu$ 是符号测度，取 Jordan 分解 $\nu=\nu^+-\nu^-$，令

$$\int f\,d\nu:=\int f\,d\nu^+-\int f\,d\nu^-.$$

若 $\nu$ 是复测度，它的实部和虚部都是有限符号测度，令

$$\int f\,d\nu:=\int f\,d(\operatorname{Re}\nu)+i\int f\,d(\operatorname{Im}\nu).$$

> 续见 [nodes/def.integral-signed-measure.3.md](./def.integral-signed-measure.3.md)
