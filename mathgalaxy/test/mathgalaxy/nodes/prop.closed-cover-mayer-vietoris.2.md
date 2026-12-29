# 闭覆盖的 Mayer–Vietoris 列　`prop.closed-cover-mayer-vietoris`　·　续页（第 2 页）
[在星图里打开](../#n=prop.closed-cover-mayer-vietoris)　·　第 1 页 [nodes/prop.closed-cover-mayer-vietoris.md](./prop.closed-cover-mayer-vietoris.md)

## 陈述（续）
设拓扑空间 $X$ 是闭集 $Z_1,Z_2$ 的并，$Z_{12}=Z_1\cap Z_2$，记各包含映射为 $i_1,i_2,i_{12}$。对 $X$ 上的阿贝尔层 $F$，用 $F|_Z$ 表示它在子空间 $Z$ 上的逆像。则有短正合列
$$0\to F\to i_{1*}(F|_{Z_1})\oplus i_{2*}(F|_{Z_2})\to i_{12*}(F|_{Z_{12}})\to0,$$
两个箭头依次为限制 $s\mapsto(s|_{Z_1},s|_{Z_2})$ 和限制之差 $(s_1,s_2)\mapsto s_1|_{Z_{12}}-s_2|_{Z_{12}}$。它诱导长正合列
$$\cdots\to H^n(X,F)\to H^n(Z_1,F|_{Z_1})\oplus H^n(Z_2,F|_{Z_2})\to H^n(Z_{12},F|_{Z_{12}})\to H^{n+1}(X,F)\to\cdots,$$
其中不升次数的箭头仍是限制和限制之差。
特别地，$F$ 在 $Z_1,Z_2$ 上的两个截面若在 $Z_{12}$ 上相等，便唯一粘合为 $X$ 上的截面。

> 续见 [nodes/prop.closed-cover-mayer-vietoris.3.md](./prop.closed-cover-mayer-vietoris.3.md)
