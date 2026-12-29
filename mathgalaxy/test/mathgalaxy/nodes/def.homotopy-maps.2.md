# 映射同伦　`def.homotopy-maps`　·　续页（第 2 页）
[在星图里打开](../#n=def.homotopy-maps)　·　第 1 页 [nodes/def.homotopy-maps.md](./def.homotopy-maps.md)

## 陈述（续）
设 $X, Y$ 是拓扑空间，$f, g : X \to Y$ 连续。称 $f$ **同伦于** $g$，如果存在连续映射

$$F : X \times [0, 1] \longrightarrow Y$$

使 $F(x, 0) = f(x)$ 且 $F(x, 1) = g(x)$ 对一切 $x \in X$ 成立。记 $f \simeq g$，
把 $F$ 叫一个**同伦**（也叫同伦映射）。

设 $A \subseteq X$。若还有 $F(a, t) = f(a) = g(a)$ 对一切 $a \in A$、$t \in [0, 1]$ 成立，
则称 $f$ 与 $g$ **相对于 $A$ 同伦**，记 $f \simeq g \; (\operatorname{rel} A)$。

两个空间**同伦等价**，如果存在连续 $f : X \to Y$、$h : Y \to X$ 使 
$h \circ f \simeq 1_{X}$ 且 $f \circ h \simeq 1_{Y}$；这时说 $X, Y$ 有相同的**同伦型**。
与某个单点同伦等价的空间叫**可缩的**。

> 续见 [nodes/def.homotopy-maps.3.md](./def.homotopy-maps.3.md)
