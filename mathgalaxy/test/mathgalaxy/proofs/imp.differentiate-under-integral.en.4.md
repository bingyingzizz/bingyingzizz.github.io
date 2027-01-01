# imp.differentiate-under-integral · implication · reviewed translation

Fix $x,n$. If $h_n(x)\ne0$, set $u=\overline{h_n(x)}/|h_n(x)|$. By `prop.differentiable-implies-continuous`, the parameter function $t\mapsto f(x,t)$ is continuous on all of $[a,b]$, including relative continuity at both endpoints. Thus on the closed interval with endpoints $t_0,t_n$, the real function $\varphi(t)=\operatorname{Re}(u f(x,t))$ is continuous and differentiable in the interior. The real mean value theorem provides an intermediate point $s$ such that

$$|h_n(x)|=\frac{\varphi(t_n)-\varphi(t_0)}{t_n-t_0}=\operatorname{Re}(u\,\partial_t f(x,s))\le g(x).$$

> continued in proofs/imp.differentiate-under-integral.en.5.md
