# 函数的柯里化　`prop.currying`
集合与群作用的柯里化及阿贝尔群反例
layer 18 · 命题 · 伴随与反射 · 范畴论
[在星图里打开](../#n=prop.currying)　·　[节点索引](../index.md)

所属主题 · [笛卡尔闭范畴](./def.cartesian-closed-category.md)

固定集合 $Y$。存在关于 $X,Z$ 自然的双射
$$\operatorname{Hom}(X\times Y,Z)\cong\operatorname{Hom}(X,Z^Y),\qquad Z^Y=\operatorname{Hom}(Y,Z).$$
因此在集合范畴中 $(-)\times Y\dashv(-)^Y$。在 $G$-集范畴中同样有这个伴随，此时 $Z^Y$ 的底集是所有函数，作用为 $(g\cdot u)(y)=g\cdot u(g^{-1}\cdot y)$，双射两侧的态射须等变。阿贝尔群范畴一般没有这样的笛卡尔伴随。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.currying.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.currying.5.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (2025), Exercise 1.57（集合情形，群作用情形由此直接验证）

## 说明
阿贝尔群中常用的是张量积与内同态的伴随。张量积不能在这里换成直积。

引用：`prop.currying`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
