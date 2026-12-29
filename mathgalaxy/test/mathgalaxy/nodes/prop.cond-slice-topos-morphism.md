# Cond/X 到开集拓扑斯的态射　`prop.cond-slice-topos-morphism`
拓扑斯态射 $c_{X} : \mathrm{Cond}/X \to \mathrm{Sh}(X)$
layer 36 · 命题 · 凝聚态集 · 凝聚态数学+范畴论
[在星图里打开](../#n=prop.cond-slice-topos-morphism)　·　[节点索引](../index.md)

设 $X$ 是拓扑空间，$\mathrm{Cond}/X:=\mathrm{Cond}/\underline{X}$，$\mathrm{Sh}(X)$ 是 $X$ 的开集景上的层范畴。存在拓扑斯态射

$$c_{X} : \mathrm{Cond}/X \longrightarrow \mathrm{Sh}(X),$$

其中

- **顺像**（右伴随）把 $Y \in \mathrm{Cond}/X$ 送到层 $c_{X*}Y:\ U \mapsto \operatorname{Hom}_{/X}(\underline{U}, Y)$；
- **逆像**（左伴随，保有限极限）把 $F \in \mathrm{Sh}(X)$ 送到 $c_X^{*}F=\varinjlim_{U \subseteq X,\ s \in F(U)} \underline{U}$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.cond-slice-topos-morphism.2.md)

refs: Le Stum, Proposition 8.1.3

> 说明见 `notes/prop.cond-slice-topos-morphism.md`

引用：`prop.cond-slice-topos-morphism`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
