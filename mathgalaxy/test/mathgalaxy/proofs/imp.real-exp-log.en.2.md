# imp.real-exp-log · implication · draft translation

Fix $x>0$, write $u=\log x$, and for $0<|h|<x$ put $v=\log(x+h)$. As $h\to0$, $v\to u$ and $v\ne u$. Since the derivative of the exponential at $u$ is $\exp u=x>0$, one can take the reciprocal of the difference quotient using `prop.limit-arithmetic`, obtaining
$$\frac{\log(x+h)-\log x}{h}=\left(\frac{\exp v-\exp u}{v-u}\right)^{-1}\longrightarrow\frac1x.$$

[Chinese original](./imp.real-exp-log.md)
