from pydantic import BaseModel
from typing import Optional, Any, Generic, TypeVar

T = TypeVar("T")

class WebResponse(BaseModel, Generic[T]):
    status: str = "success"
    message: str = "Request processed successfully"
    data: Optional[T] = None