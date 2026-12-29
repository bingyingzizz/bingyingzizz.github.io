# 谱序列　`def.spectral-sequence`　·　续页（第 3 页）
[在星图里打开](../#n=def.spectral-sequence)　·　第 1 页 [nodes/def.spectral-sequence.md](./def.spectral-sequence.md)　·　上一页 [nodes/def.spectral-sequence.2.md](./def.spectral-sequence.2.md)

## 陈述（续）
阿贝尔范畴中的上同调型谱序列由下列数据组成：

1. 各页的双分次对象 $E_r^{p,q}$（$p,q\in\mathbb Z$、$r\ge r_0$）及满足 $d_r^2=0$ 的微分

$$d^{p,q}_{r} : E^{p,q}_{r} \longrightarrow E^{p+r,\, q-r+1}_{r}$$

2. 逐页指定的同构 $E^{p,q}_{r+1}\cong\ker d^{p,q}_r/\operatorname{im}d^{p-r,q+r-1}_r$。

若每个固定位置的进出微分从某一页起都为零，由指定同构得到稳定值 $E_\infty^{p,q}$。

> 续见 [nodes/def.spectral-sequence.4.md](./def.spectral-sequence.4.md)
