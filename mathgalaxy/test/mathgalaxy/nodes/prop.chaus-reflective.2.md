# 紧 Hausdorff 空间的反射　`prop.chaus-reflective`　·　续页（第 2 页）
[在星图里打开](../#n=prop.chaus-reflective)　·　第 1 页 [nodes/prop.chaus-reflective.md](./prop.chaus-reflective.md)

## 陈述（续）
$\mathbf{CHaus}$ 是 $\mathbf{Top}$ 的**反射子范畴**，反射称为 **Stone–Čech 反射**：

$$\beta : \mathbf{Top} \longrightarrow \mathbf{CHaus}, \qquad X \mapsto \beta X$$

即对每个 $X \in \mathbf{Top}$ 与每个紧 Hausdorff 空间 $K$，

$$\operatorname{Hom}_{\mathbf{CHaus}}\bigl(\beta X,\ K\bigr) \;\cong\; \operatorname{Hom}_{\mathbf{Top}}\bigl(X,\ K\bigr)$$

该自然双射由沿典范映射 $e_X:X\to\beta X$ 预复合给出。当典范映射为拓扑嵌入时，$\beta X$ 才是 $X$ 的通常意义下的 **Stone–Čech 紧化**。$e_X$ 的像稠密，它是拓扑嵌入当且仅当 $X$ 完全正则。若 $X$ 本身紧且 Hausdorff，则 $e_X$ 是同胚。

> 续见 [nodes/prop.chaus-reflective.3.md](./prop.chaus-reflective.3.md)
