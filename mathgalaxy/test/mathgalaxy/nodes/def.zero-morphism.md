# 零态射　`def.zero-morphism`
零态射与复合吸收律
layer 10 · 定义 · 范畴与图 · 范畴论
[在星图里打开](../#n=def.zero-morphism)　·　[节点索引](../index.md)

称范畴 $\mathcal C$ **具有零态射**，如果对每对对象 $X,Y$ 指定一个态射 $0_{X,Y}:X\to Y$，使任给 $a:W\to X$ 和 $b:Y\to V$，均有

$$0_{X,Y}a=0_{W,Y},\qquad b0_{X,Y}=0_{X,V}.$$

这些指定态射就是零态射。

## 为什么成立（入边，证明在 proofs/）
- [`def.category`](../nodes/def.category.md) 范畴：用到了定义 范畴　[proofs/dep.o07-category-to-zero-morphism.md](../proofs/dep.o07-category-to-zero-morphism.md)

- …另有入边，续页见 [第 2 页](./def.zero-morphism.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.zero-morphism.3.md)

refs: B. Le Stum, An introduction to condensed mathematics (10 March 2025), Definition 5.1.5, p. 101（原书加法范畴的零态射与核；此处按复合吸收条件独立定义）

> 说明见 `notes/def.zero-morphism.md`

引用：`def.zero-morphism`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
