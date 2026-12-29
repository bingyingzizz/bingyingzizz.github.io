# 范畴　`def.category`　·　续页（第 6 页）
[在星图里打开](../#n=def.category)　·　第 1 页 [nodes/def.category.md](./def.category.md)　·　上一页 [nodes/def.category.5.md](./def.category.5.md)

## 陈述（续）
一个**范畴**由对象全体 $\mathcal O$、态射全体 $M$、源和靶 $s,t:M\to\mathcal O$、单位 $i$ 与复合 $\circ$ 组成。写 $f:X\to Y$ 表示 $s(f)=X$ 且 $t(f)=Y$。固定宇宙 $U$（见 `def.universe`）。若每对对象间的态射全体 $\operatorname{Hom}_{\mathcal C}(X,Y)$ 都是小集合，称为**局部小范畴**。当对象与态射各成小集合时，称为**小范畴**，此时 $(\mathcal O,M,s,t)$ 是一个有向图（见 `def.graph`）。

每个对象 $X$ 有恒等态射 $1_X=i(X):X\to X$。反范畴见 `def.opposite-category`。原范畴中复合的定义域是
$$M\times_{s,t}M=\{(g,f)\in M\times M:s(g)=t(f)\}.$$
若 $f:X\to Y$、$g:Y\to Z$，则 $g\circ f:X\to Z$。要求
$$1_Y\circ f=f=f\circ1_X,$$
且对每个可顺次复合的三元组 $X\xrightarrow f Y\xrightarrow g Z\xrightarrow h W$，有
$$h\circ(g\circ f)=(h\circ g)\circ f.$$

> 续见 [nodes/def.category.7.md](./def.category.7.md)
