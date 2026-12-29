# 分式线性变换成群　`prop.mobius-group`
分式线性变换构成群：$\operatorname{PGL}(2, \mathbb{C})$
layer 22 · 命题 · 共形映射与正规族 · 复变函数
[在星图里打开](../#n=prop.mobius-group)　·　[节点索引](../index.md)

所属主题 · [分式线性变换](./def.mobius.md)

所有分式线性变换在复合下构成一个群，记作 $\operatorname{PGL}(2, \mathbb{C})$，它同构于 $2 \times 2$ 可逆复矩阵群模去非零标量矩阵：
$$\mathrm{PGL}(2,\mathbb C)=\mathrm{GL}(2,\mathbb C)/\{\lambda I:\lambda\in\mathbb C^\times\}.$$

若 $T(z)=(az+b)/(cz+d)$，则 $T^{-1}(w)=(dw-b)/(-cw+a)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.mobius-group.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.mobius-group.4.md)

refs: Ahlfors, Complex Analysis (3rd ed.), Ch. 3 · Linear Transformations；J. Orloff, Complex Variables with Applications, MIT 18.04 (2018), §10.7, pp. 4–6

## 说明
在球面局部坐标中考察全纯性，可进一步得到 `thm.sphere-automorphisms`。

引用：`prop.mobius-group`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
