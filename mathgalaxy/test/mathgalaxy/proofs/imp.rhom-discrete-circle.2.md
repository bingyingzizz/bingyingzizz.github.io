# 自由消解对偶与紧提升
`imp.rhom-discrete-circle` · 推出 · strong 边 · 根 `../`

`thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `prop.rhom-ze-powers` 离散空间上自由模的导出 Hom + `thm.pid-injective-divisible` 内射等价于可除 + `thm.tykhonov` Tychonoff 定理 + `prop.exact-sequence-topo-ab` 紧提升条件与凝聚态正合性 + `prop.continuous-hom-condensed` 连续同态与内部 Hom + `prop.exact-to-triangle` 正合列给出导出三角 → `prop.rhom-discrete-circle` 离散群到圆群的内部导出 Hom

使用 `prop.exact-to-triangle`，对消解取到 $T$ 的内部导出 Hom。自由项由 `prop.rhom-ze-powers` 计算，得到三角
$$\operatorname{RHom}(D,T)\to T^A\xrightarrow{f^*}T^B\to\operatorname{RHom}(D,T)[1].$$
若 $f(e_b)=\sum_a n_{ab} e_a$，第 $b$ 个输出坐标为 $\sum_a n_{ab}t_a$，是有限和，所以连续。圆群上乘任意正整数皆满，由 `thm.pid-injective-divisible` 它在抽象阿贝尔群中内射。因此从关系子群到圆群的同态总能延拓，$f^*$ 满射。

> 续见 proofs/imp.rhom-discrete-circle.3.md
