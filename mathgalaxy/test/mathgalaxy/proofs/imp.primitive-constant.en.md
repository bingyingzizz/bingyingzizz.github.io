# imp.primitive-constant · implication · draft translation

def.antiderivative + thm.mvt + prop.differentiable-implies-continuous ⇒ prop.antiderivative-constant

Apply the mean value theorem to the difference of two primitives

If $G$ is also a primitive, put $H=G-F$. Subtracting the difference quotients gives $H'=G'-F'=0$. For arbitrary $x<y$ belonging to $I$, $H$ is continuous on $[x,y]$ and differentiable inside, so the mean value theorem gives $H(y)-H(x)=(y-x)H'(\xi)=0$, showing $H$ is constant. Conversely, adding a constant does not change difference quotients, so every $F+C$ remains a primitive.

[Chinese original](./imp.primitive-constant.md)
